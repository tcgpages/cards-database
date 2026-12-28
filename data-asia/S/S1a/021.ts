import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "hatachu",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],

	description: { ja: "非常に 狂暴な 性格。 口から出す 破壊光線は すべてのものを 焼きつくす。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },

	attacks: [
		{
			name: { ja: "たたきつぶす" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "おおあらし" },
			damage: 200,
			cost: ["Water", "Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "場に出ているスタジアムをトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570204 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [130],
}

export default card
