import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "2000ねん いじょう ねむっていた ドータクンが こうじげんばから ほりだされ だいニュースに なった。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドーミラー" },
	level: 40,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ミラクルオラクル" },
			effect: {
				ja: "自分の番に1回使える。自分の山札からカードを1枚引く。その後、自分の手札を1枚トラッシュ。トラッシュしたカードがエネルギーなら、さらに1枚引く。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "あやしいこくいん" },
			damage: 50,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699105,
				tcgplayer: 605803,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699105,
				tcgplayer: 605803,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [437],
}

export default card
