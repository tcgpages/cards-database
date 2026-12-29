import { Card } from "../../../interfaces"
import Set from "../Bb"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "9ほんの しっぽには それぞれ ちがう しんぴてきな ちからが ひめられている という はなしだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },

	attacks: [
		{
			name: { ja: "ねつかそく" },
			cost: ["Fire"],
			effect: { ja: "自分のトラッシュの炎エネルギーを3枚まで、自分のポケモン1匹につける。" },
		},
		{
			name: { ja: "やきこがす" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669886 },
		},
	],
	rarity: "None",
	dexId: [38],
}

export default card
