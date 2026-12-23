function guideMedia(folder, video, thumbnail) {
    const base = `https://r2.media.pukno.net/knowledge-base/media/${folder}`;
    return { src: `${base}/VIDEO/${video}`, poster: `${base}/THUMBNAILS/${thumbnail}` };
}

const guideVideos = {
    'getting-started': guideMedia('1_VIDEO_GETTING_STARTED', 'PUKNO_setup_walkthrough_EN_v2.mp4', '1a5698c3-635f-4064-a31c-4b9fa8edb929.png'),
    'on-this-mac': guideMedia('2_VIDEO_RUN_AI_ON_YOUR_MAC', 'PUKNO_01_run_ai_on_your_mac_EN.mp4', 'PUKNO_01_thumbnail_A.png'),
    'phala': guideMedia('3_VIDEO_USE_PHALA', 'PUKNO_03_phala_EN.mp4', 'PUKNO_03_thumbnail.png'),
    'tinfoil': guideMedia('4_VIDEO_USE_TINFOIL', 'PUKNO_02_tinfoil_EN.mp4', 'PUKNO_02_thumbnail.png')
};
