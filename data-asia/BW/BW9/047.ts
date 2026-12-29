import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "怒ったときに 口から 吹き出す 炎には 毒素も 混じっていて やけどになると いつまでも うずく。" },
	stage: "Stage1",
	evolveFrom: { ja: "デルビル" },

	attacks: [
		{
			name: { ja: "くらいつく" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
		{
			name: { ja: "もえさかるツメ" },
			damage: "60+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「プラズマ団」のポケモンなら、60ダメージを追加し、相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 567559 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 567559 },
		},
	],
	rarity: "Rare",
	dexId: [229],
}

export default card
