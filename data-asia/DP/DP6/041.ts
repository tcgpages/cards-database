import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ヨノワール" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "サマヨール" },
	level: 48,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "かげのしれい" },
			effect: {
				ja: "自分の番に1回使える。自分の山札からカードを2枚引き、自分の手札が7枚以上になったら、6枚になるまで手札をトラッシュ。その後、このポケモンにダメージカウンターを2個のせる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ダメージイーブン" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分のダメージカウンターと同じ数のダメージカウンターを、相手のポケモン1匹にのせる。" },
		},
		{
			name: { ja: "ナイトスピン" },
			damage: 50,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "次の相手の番、自分は、ついているエネルギーが2個以下のポケモンから、ワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+30" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690600,
				tcgplayer: 608140,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690600,
				tcgplayer: 608140,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [477],
}

export default card
