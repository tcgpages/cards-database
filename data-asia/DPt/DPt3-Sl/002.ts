import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "リザードンGLV.X" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "リザードンG" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ちからをよぶ" },
			effect: { ja: "自分の番に何回でも使える。自分のポケモンのエネルギーを1個選び、このポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヘルファイヤー" },
			damage: 150,
			cost: ["Fire", "Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分のエネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676454,
				tcgplayer: 608732,
			},
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676454 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [6],
	suffix: "SP",
}

export default card
