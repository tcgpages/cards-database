import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "パンプジン" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "新月の 夜に 不気味な 声で 歌いながら 街中を さまよう。 その歌を 聞くと のろわれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "バケッチャ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ビッグぼっちゃ" },
			effect: { ja: "このポケモンに草エネルギーがついているなら、このポケモンの最大HPは「200」になる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ホラーノート" },
			damage: "10×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分の手札の枚数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564002,
				tcgplayer: 603579,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564002 },
		},
	],
	rarity: "Rare",
	dexId: [711],
}

export default card
