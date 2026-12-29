import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アシレーヌ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: { ja: "水のバルーンを 歌で 操る。 そのメロディは 仲間に 学び 代々 群れに 引き継がれていく。" },
	stage: "Stage2",
	evolveFrom: { ja: "オシャマリ" },

	attacks: [
		{
			name: { ja: "チャームボイス" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "うたかたのアリア" },
			damage: 100,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598096,
				cardmarket: 468449,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [730],
}

export default card
