import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "スカンプー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "おしりから 相手の 顔を めがけて ものすごく 臭い 汁を 飛ばす。 汁は ５メートル先まで とどく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくガス" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570231 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [434],
}

export default card
