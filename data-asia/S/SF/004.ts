import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "あふれるほどの 電気エネルギーを 体内に ためこんでいるので 少しの 刺激で 爆発する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "エネエネはつでん" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使えて、使ったなら、このポケモンをきぜつさせる。自分の山札から雷エネルギーを2枚まで選び、自分の雷ポケモンに好きなようにつける。そして山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ライトニングボール" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 533942,
				tcgplayer: 596133,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [101],
}

export default card
