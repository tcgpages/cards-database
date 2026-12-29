import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ナッシー" },
	illustrator: "miki kudo",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "３つの頭は 皆 別の ことを 考えている。 行きたい 方向が 違うと 身動きが とれなくなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマタマ" },

	attacks: [
		{
			name: { ja: "ドタマわり" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選ぶ。次の相手の番、このワザを受けたポケモンは、選ばれたワザが使えない。" },
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 90,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571934 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [103],
}

export default card
