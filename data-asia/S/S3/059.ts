import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "マーイーカ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "回転しながら 発光体を 点滅。 光の パターンで 仲間と コミュニケーションする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Darkness"],
		},
		{
			name: { ja: "はいごをねらう" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンがこんらんなら、50ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568765 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [686],
}

export default card
