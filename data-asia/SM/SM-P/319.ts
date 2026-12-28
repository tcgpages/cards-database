import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ウソッキー" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "お年寄りに 人気で 専門誌も あるほど。 愛好家は 腕の 長さや 角度に こだわるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 20,
			cost: ["Fighting"],
		},
		{
			name: { ja: "テリトリーアタック" },
			damage: 80,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "場に自分のスタジアムが出ていないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598396,
				cardmarket: 470154,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [185],
}

export default card
