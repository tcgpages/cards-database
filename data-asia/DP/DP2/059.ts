import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "クロバット" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "4まいの はねで より しずかに より はやく とべるように なった。 よるになると かつどうを はじめる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴルバット" },
	level: 45,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しんかでどくどく" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。相手のバトルポケモン1匹をどくにする。ポケモンチェックのとき、このどくでのせるダメージカウンターの数は2個になる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "おそってきえる" },
			cost: ["Psychic", "Psychic"],
			effect: { ja: "相手のポケモン1匹に、50ダメージ。コインを1回投げウラなら、自分と自分についているすべてのカードを、自分の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699053,
				tcgplayer: 605826,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 699053 },
		},
	],
	rarity: "Rare",
	dexId: [169],
}

export default card
