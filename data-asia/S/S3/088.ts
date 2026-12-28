import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ヨクバリス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "しっぽに 木の実を 溜めこむ。 溜めこみすぎて ポロポロ こぼすが 鈍いので 気がつかない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホシガリス" },

	attacks: [
		{
			name: { ja: "こそげおとす" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "ダメージを与える前に、相手のバトルポケモンについている「ポケモンのどうぐ」をトラッシュする。" },
		},
		{
			name: { ja: "しばいてにげる" },
			damage: 100,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンと、ついているすべてのカードを、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568794 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [820],
}

export default card
