import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ホイーガ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "じっとして 進化の エネルギーを ためているが 敵が 近づくと 毒のトゲを 刺すため 動きだす。" },
	stage: "Stage1",
	evolveFrom: { ja: "フシデ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "どくのトゲ" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをどくにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "かいてんアタック" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568640,
				tcgplayer: 601573,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568640,
				tcgplayer: 601573,
			},
		},
	],
	rarity: "Common",
	dexId: [544],
}

export default card
