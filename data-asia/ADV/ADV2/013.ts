import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "バクフーンex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 160,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "マグマラシ" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "フレイムサークル" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ツインブラスト" },
			damage: 100,
			cost: ["Fire", "Fire", "Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }, { type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784387,
				tcgplayer: 613577,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784387,
				tcgplayer: 613577,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [157],
}

export default card
