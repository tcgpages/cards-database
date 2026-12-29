import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ズルズキン" },
	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "やる気の なさげな キックは ローブシンの もつ コンクリートも 砕くほどの 破壊力。" },
	stage: "Stage1",
	evolveFrom: { ja: "ズルッグ" },

	attacks: [
		{
			name: { ja: "おいつめる" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "バッドブロウル" },
			damage: "90+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "この番、手札から「ネズ」を出して使っていたなら、90ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568764 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [560],
}

export default card
