import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
	name: { ja: "リザードンex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Darkness"],
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "れんごくしはい" },
			effect: {
				ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分の山札から「基本炎エネルギー」を3枚まで選び、自分のポケモンに好きなようにつける。そして山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "バーニングダーク" },
			damage: "180+",
			cost: ["Fire", "Fire"],
			effect: { ja: "相手がすでにとったサイドの枚数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 770854,
				tcgplayer: 588625,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [6],
}

export default card
