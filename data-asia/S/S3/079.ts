import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "エネコロロ" },
	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "美しい 毛並みを 持ち 女性トレーナーに 大人気。 決まった 住処を 持たない。" },
	stage: "Stage1",
	evolveFrom: { ja: "エネコ" },

	attacks: [
		{
			name: { ja: "みわくのしっぽ" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ムーンインパクト" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568785 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [301],
}

export default card
