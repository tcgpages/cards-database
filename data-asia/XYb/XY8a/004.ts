import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ヤナッキー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "気性が 激しく トゲの ついた 尻尾を 振り回して 戦う。 頭の 葉っぱは とても 苦い。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤナップ" },

	attacks: [
		{
			name: { ja: "ファイヤートス" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから炎エネルギーを3枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "ハンドスリング" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の手札の枚数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563322,
				tcgplayer: 604043,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563322 },
		},
	],
	rarity: "Common",
	dexId: [512],
}

export default card
