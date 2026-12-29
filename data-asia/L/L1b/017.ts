import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "バクフーン" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "マグマラシ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "アフターバーナー" },
			effect: {
				ja: "自分の番に1回使える。自分のトラッシュの炎エネルギーを1枚、自分のポケモンにつける。その後、そのポケモンにダメカンを1個のせる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "フレアデストロイ" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギー1個と、相手のバトルポケモンについているエネルギー1個を、トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670010,
				tcgplayer: 608252,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670010 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [157],
	suffix: "Prime",
}

export default card
