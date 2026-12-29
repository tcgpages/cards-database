import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "メッソン" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "怯えると 玉ねぎ１００個分の 催涙成分を もつ 涙を 流して もらい泣き させる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568530 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [816],
}

export default card
