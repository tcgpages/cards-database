import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ジャローダ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "頭を 高く 持ち上げて 相手を 威圧する。 強敵と 戦う ときだけ 本気を 出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジャノビー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ロイヤルヒール" },
			effect: { ja: "このポケモンがいるかぎり、ポケモンチェックのたび、自分のポケモン全員のHPを、それぞれ「10」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "グラスミキサー" },
			damage: 60,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分のポケモンについている草エネルギーを好きなだけ選び、自分のポケモンに好きなようにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569902,
				tcgplayer: 600882,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 569902,
				tcgplayer: 600882,
			},
		},
	],
	rarity: "Rare",
	dexId: [497],
}

export default card
