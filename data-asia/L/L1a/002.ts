import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "コクーン" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "サナギだが すこしなら うごける。 てきに おそわれそうになると どくばりを だしてくることもある。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビードル" },

	attacks: [
		{
			name: { ja: "スピードしんか" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンから進化するカードを、自分の山札から1枚選び、このポケモンにのせて進化させる。そして山札を切る。" },
		},
		{
			name: { ja: "どくばり" },
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669916,
				tcgplayer: 608004,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669916 },
		},
	],
	rarity: "Uncommon",
	dexId: [14],
}

export default card
