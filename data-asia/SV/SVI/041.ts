import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "メルメタルex" },
	illustrator: "takuyoa",
	category: "Pokemon",
	hp: 280,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "メルタン" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "アイアンスイング" },
			damage: "100×",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×100ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 761061,
				tcgplayer: 593403,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [809],
}

export default card
