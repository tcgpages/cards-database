import { Card } from "../../../interfaces"
import Set from "../MPS08"

const card: Card = {
	set: Set,
	name: { ja: "タテトプス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "たての化石" },
	level: "25",

	attacks: [
		{
			name: { ja: "アイアンヘッド" },
			damage: "20×",
			cost: ["Metal", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566538,
				tcgplayer: 613772,
			},
		},
	],
	rarity: "None",
	dexId: [410],
}

export default card
