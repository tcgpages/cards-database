import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "博士的研究",
		th: "งานวิจัยของศาสตราจารย์",
		id: "Penelitian Profesor (Profesor Futu)"
	},

	illustrator: "kirisAki",
	category: "Trainer",

	effect: {
		'zh-tw': "將自己的手牌全部丟棄，從牌庫抽出7張卡。",
		th: "ทิ้งการ์ดบนมือฝ่ายเราทั้งหมดที่ตำแหน่งทิ้งการ์ด จั่วการ์ด 7 ใบจากสำรับการ์ด",
		id: "Buang semua Kartu Pegangan sendiri ke Trash, lalu ambil 7 kartu dari atas Deck."
	},

	trainerType: "Supporter",
	regulationMark: "G"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "エレキジェネレーター" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から5枚見て、その中から「基本雷エネルギー」を2枚まで選び、ベンチの雷ポケモンに好きなようにつける。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 752338 },
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export const localized = { ja }
export default card