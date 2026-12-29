import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "レジスチル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "どんな 金属よりも 硬いと 言われる 体。 調査の 結果 体の 中は 空洞だった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アイアンヘッド" },
			damage: "30×",
			cost: ["Metal", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "ふういんのてっつい" },
			damage: 70,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンEX」なら、そのポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563563,
				tcgplayer: 603968,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563563 },
		},
	],
	rarity: "Uncommon",
	dexId: [379],
}

export default card
