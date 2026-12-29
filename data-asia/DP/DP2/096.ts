import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ケッキング" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "せかいいち ぐうたらな ポケモン。 ねころがっているだけに みえるが はんげきの パワーを ためている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヤルキモノ" },
	level: 56,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "やるきいっぱつ" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。コインを1回投げオモテなら、この番、このポケモンが使う「ぐうたらパンチ」のダメージは「130」になる。ウラなら、この番、このポケモンはワザを使えず、にげるもできない。（このポケモンがバトル場をはなれたなら、この効果はなくなる。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ぐうたらパンチ" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699090,
				tcgplayer: 605836,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699090,
				tcgplayer: 605836,
			},
		},
	],
	rarity: "Rare",
	dexId: [289],
}

export default card
