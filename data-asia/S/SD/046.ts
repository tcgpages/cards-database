import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ブリムオン" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],

	description: { ja: "頭痛になるほどの サイコパワーを 周囲に 放って ほかの 生物を 遠ざけているのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "テブリム" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ハザードセンス" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをこんらんにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ライフサッカー" },
			damage: 100,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481924,
				tcgplayer: 594953,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [858],
}

export default card
