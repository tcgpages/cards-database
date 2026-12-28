import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "子どもだが ６本の しっぽが 美しい。 成長すると さらに しっぽが 増える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "けとばす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570195 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [37],
}

export default card
