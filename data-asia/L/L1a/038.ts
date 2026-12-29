import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ルージュラ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "リズミカルに からだを ゆらしてる。 そのときの かんじょうに よって リズムは ことなるらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ものまね" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、相手の手札の枚数ぶん、自分の山札からカードを引く。" },
		},
		{
			name: { ja: "したでなめる" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669952,
				tcgplayer: 608041,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669952 },
		},
	],
	rarity: "Common",
	dexId: [124],
}

export default card
