export let peerConstraints = {
  //   iceServers: [
  //     {
  //       urls: 'stun:66.51.123.88:3478',
  //     },
  //     {
  //       urls: 'turn:66.51.123.88:3478?transport=tcp',
  //       username: 'ZenTrack',
  //       credential: 'ZenTrackRTC',
  //     },
  //   ],

  iceServers: [
    {urls: ['stun:66.51.123.88:3478']},
    {
      urls: ['turn:66.51.123.88:3478'],
      username: 'ZenTrack',
      credential: 'ZenTrackRTC',
    },
  ],
};

// export let peerConnection = new RTCPeerConnection({
//   ...peerConstraints,
//   iceTransportPolicy: 'all',
// });
