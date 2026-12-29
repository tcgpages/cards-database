import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "カゲボウズ" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かなしばり" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンのワザを1つ選ぶ。次の相手の番、このワザを受けた相手のバトルポケモンは、選ばれたワザを使えない。" },
		},
		{
			name: { ja: "のろう" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンに、ダメカンを1個のせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668954,
				tcgplayer: 608639,
			},
		},
	],
	rarity: "Common",
	dexId: [353],
}

export default card
