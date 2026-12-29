import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "バクフーン" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],

	description: { ja: "燃えさかる 体毛を こすり合わせ 爆風を 起こして 攻撃する。 大技を 隠し持っている。" },
	stage: "Stage2",
	evolveFrom: { ja: "マグマラシ" },

	attacks: [
		{
			name: { ja: "ばくてんか" },
			cost: ["Fire"],
			effect: { ja: "自分の山札にある炎エネルギーを3枚まで、自分のポケモンに好きなようにつける。そして山札を切る。" },
		},
		{
			name: { ja: "バーストインフェルノ" },
			damage: 100,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598342,
				cardmarket: 469884,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [157],
}

export default card
