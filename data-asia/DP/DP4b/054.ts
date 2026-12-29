import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ジグザグマ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "ジグザグに あるいて くさかげや じめんに うまっている たからものを みつけるのが とくいな ポケモン。" },
	stage: "Basic",
	level: 6,

	attacks: [
		{
			name: { ja: "ひろう" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュのカードを1枚、相手プレイヤーに見せてから、自分の山札の上にもどす。" },
		},
		{
			name: { ja: "にどづき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698644,
				tcgplayer: 606879,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698644,
				tcgplayer: 606879,
			},
		},
	],
	rarity: "Common",
	dexId: [263],
}

export default card
