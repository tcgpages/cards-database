import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "パルスワン" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: { ja: "電気を つくって 脚に 送り 走りを アシスト。 三日三晩 休まず 走れるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワンパチ" },

	attacks: [
		{
			name: { ja: "かじりつく" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "とうしのキバ" },
			damage: "90+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンV・GX」なら、90ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481874,
				tcgplayer: 594943,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [836],
}

export default card
