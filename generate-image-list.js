const fs = require('fs');
const path = require('path');

// 이미지 파일 확장자
const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];

// 이미지 폴더에서 모든 이미지 파일 목록 가져오기
function getImageFiles(folderPath) {
  try {
    if (!fs.existsSync(folderPath)) {
      console.log(`폴더가 없습니다: ${folderPath}`);
      return [];
    }

    const files = fs.readdirSync(folderPath);
    const imageFiles = files
      .filter(file => {
        const ext = path.extname(file).toLowerCase();
        return imageExtensions.includes(ext);
      })
      .map(file => `images/${file}`);

    return imageFiles;
  } catch (error) {
    console.error(`폴더 읽기 오류 (${folderPath}):`, error.message);
    return [];
  }
}

// JSON 파일 생성
function generateJSON() {
  // images 폴더의 모든 이미지 목록
  const allImages = getImageFiles('./image_slider/images');
  console.log(`총 ${allImages.length}개 이미지 발견`);

  // JSON 파일 저장
  fs.writeFileSync('./image_slider/images.json', JSON.stringify(allImages, null, 2));
  console.log('image_slider/images.json 생성 완료');

  console.log('\n이미지 목록 생성 완료!');
}

// 스크립트 실행
generateJSON();
