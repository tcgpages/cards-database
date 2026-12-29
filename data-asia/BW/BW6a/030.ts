import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "フシデ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "頭と しっぽの 触覚で 空気の揺れを 感じ取り 獲物の 位置や 様子を 把握している。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "どくのトゲ" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをどくにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568637,
				tcgplayer: 601572,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568637,
				tcgplayer: 601572,
			},
		},
	],
	rarity: "Common",
	dexId: [543],
}

export default card
