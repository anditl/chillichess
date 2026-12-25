export class Online {
  async join(code, handlers) {
    await this.leave();
    const {joinRoom} = await import('trystero');
    const config = globalThis.chilliConfig;
    const settings = {appId: config.appId};
    if (config.turnServers.length) settings.turnConfig = config.turnServers;
    this.room = joinRoom(settings, code);
    this.action = this.room.makeAction('game');
    this.action.onMessage((data, ctx) => handlers.message(data, ctx.userId));
    this.room.onUserJoin(({userId}) => handlers.join(userId));
    this.room.onUserLeave(({userId}) => handlers.leave(userId));
    this.room.onError(err => handlers.error(err.message || 'Verbindung fehlgeschlagen.'));
    this.self = await this.room.getSelf();
    return this.self.userId;
  }
  send(data, target) {
    return this.action?.send(data, target ? {target} : undefined).catch(() => {});
  }
  async leave() {
    if (this.room) await this.room.leave();
    this.room = this.action = this.self = null;
  }
}
export function newCode() {
  const n = new Uint32Array(1);
  crypto.getRandomValues(n);
  return String(n[0] % 10000).padStart(4,'0');
}
