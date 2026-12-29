import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHK"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "妮莫",
		th: "เนโม",
		id: "Nemola"
	},

	illustrator: "Sanosuke Sakuma",
	category: "Trainer",

	effect: {
		'zh-tw': "從自己的牌庫抽出3張卡。",
		th: "จั่วการ์ด 3 ใบจากสำรับการ์ดฝ่ายเรา",
		id: "Ambil 3 kartu dari atas Deck sendiri."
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
			thirdParty: {
				cardmarket: 752271,
				tcgplayer: 588715,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export const localized = { ja }
export default card