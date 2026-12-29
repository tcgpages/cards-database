import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "セレビィ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "時間を 越える 力を 使う。 平和な 時代にだけ 姿を 見せると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "タイムコール" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の場のポケモン1匹から進化するカードを、自分の山札から1枚選び、そのポケモンにのせて進化させる。そして山札を切る。" },
		},
		{
			name: { ja: "やどりぎのタネ" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560376,
				tcgplayer: 606025,
			},
		},
	],
	rarity: "None",
	dexId: [251],
}

export default card
