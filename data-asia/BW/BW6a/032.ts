import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ペンドラー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],

	description: { ja: "獲物を 首のツメで 挟みこみ 身動きを とれなくしてから 猛毒を 与え とどめを 刺す。" },
	stage: "Stage2",
	evolveFrom: { ja: "ホイーガ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "どくのトゲ" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをどくにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ベノムショック" },
			damage: "80+",
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンがどくなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568645,
				tcgplayer: 601584,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568645,
				tcgplayer: 601584,
			},
		},
	],
	rarity: "Rare",
	dexId: [545],
}

export default card
