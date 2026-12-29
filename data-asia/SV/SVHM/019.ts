import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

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
	name: { ja: "エネルギーつけかえ" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の場のポケモンについている基本エネルギーを1個選び、自分の別のポケモンにつけ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 752337 },
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export const localized = { ja }
export default card