import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ブーバーン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "せっし 2000どの ひのたまを うでの さきから うちだす。 くちから はく いきも もえている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブーバー" },

	attacks: [
		{
			name: { ja: "やまやき" },
			cost: ["Fire"],
			effect: { ja: "このポケモンについている炎エネルギーの数ぶん、相手の山札を上からトラッシュ。コインを1回投げウラなら、このポケモンについている炎エネルギーをすべてトラッシュ。" },
		},
		{
			name: { ja: "バーストパンチ" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668798,
				tcgplayer: 608390,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668798 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668798 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668798 },
		},
	],
	rarity: "Rare",
	dexId: [467],
}

export default card
