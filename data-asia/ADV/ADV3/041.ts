import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "フライゴン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ビブラーバ" },

	attacks: [
		{
			name: { ja: "エナジーシャワー" },
			cost: ["Grass", "Lightning"],
		},
		{
			name: { ja: "レインボーバーン" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784361,
				tcgplayer: 612982,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784361,
				tcgplayer: 612982,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [330],
}

export default card
