import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "サニーゴ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "南の きれいな 海を好む。 汚れた 海だと サンゴの 枝は 色がくすみ ボロボロになるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とげキャノン" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "パワージェム" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563453,
				tcgplayer: 605281,
			},
		},
	],
	rarity: "None",
	dexId: [222],
}

export default card
