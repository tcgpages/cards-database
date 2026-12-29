import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "バオップ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "火山の 洞穴で 暮らす。 頭の ふさの 中が 燃えていて ３００度の 高温になる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "とびかかる" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604657 },
		},
	],
	rarity: "None",
	dexId: [513],
}

export default card
