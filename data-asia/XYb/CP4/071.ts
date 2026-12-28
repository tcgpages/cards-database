import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "チャーレム" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "ヨガの 修行で 鍛えられた サイコパワーで 相手の 動きを 予測する ことが できるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "アサナン" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Ω（オメガ）連打" },
			effect: { ja: "このポケモンは、ワザを2回連続で使える。（1回目で相手のバトルポケモンがきぜつしたなら、次のポケモンが出た後、2回目を使う。）" },
		},
	],

	attacks: [
		{
			name: { ja: "めいそう" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "ヨガキック" },
			damage: 30,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562750,
				tcgplayer: 605568,
			},
		},
	],
	rarity: "None",
	dexId: [308],
}

export default card
