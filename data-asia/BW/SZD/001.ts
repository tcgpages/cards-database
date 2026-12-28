import { Card } from "../../../interfaces"
import Set from "../SZD"

const card: Card = {
	set: Set,
	name: { ja: "ロゼリア" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "元気な ロゼリアほど 花から いい 香りを  醸し出し かいだ 人を とても リラックスさせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちくりとさす" },
			damage: "10+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604877,
				cardmarket: 568976,
			},
		},
	],
	rarity: "None",
	dexId: [315],
}

export default card
