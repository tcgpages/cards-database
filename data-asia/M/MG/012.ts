import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "ゴース" },
	illustrator: "MARINA Chikazawa",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "ガスから 生まれた 生命体。 毒を含んだ ガスの 体に 包まれると だれでも 気絶する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふいをつく" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732898 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 732899 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [92],
}

export default card
