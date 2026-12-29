import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "スピアー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "コクーン" },
	level: 47,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "はねをならす" },
			effect: {
				ja: "自分の番に1回使える。自分の山札の草ポケモンを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ニードルショック" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手をどくとマヒにする。前の自分の番に、自分のポケモンが「ニードルショック」を使っていたなら、どくとマヒにする効果はなくなる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678083,
				tcgplayer: 607183,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678083 },
		},
	],
	rarity: "Rare",
	dexId: [15],
}

export default card
