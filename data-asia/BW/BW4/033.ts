import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "エーフィ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "全身の 体毛は 敏感。 わずかな 空気の 揺れも 感じて これからの 天気を 当ててしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たいようのけいじ" },
			effect: { ja: "このポケモンがいるかぎり、エネルギーがついている自分のポケモン全員は、相手のポケモンが使うワザの効果を受けない。[ダメージは受ける。]" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコリポート" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手の手札を見る。" },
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
				cardmarket: 569266,
				tcgplayer: 601383,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [196],
}

export default card
