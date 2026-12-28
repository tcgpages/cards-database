import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "モジャンボ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "腕を 食べられても へっちゃら。 再生能力が 高いので あっ というまに 元通りになる。" },
	stage: "Stage1",
	evolveFrom: { ja: "モンジャラ" },

	attacks: [
		{
			name: { ja: "ひゃくれつウィップ" },
			damage: "30×",
			cost: ["Grass"],
			effect: { ja: "このポケモンについている草エネルギーの数×30ダメージ。次の自分の番、このポケモンは「ひゃくれつウィップ」を使えない。" },
		},
		{
			name: { ja: "メガドレイン" },
			damage: 70,
			cost: ["Grass", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568385,
				tcgplayer: 601650,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568385 },
		},
	],
	rarity: "Rare",
	dexId: [465],
}

export default card
