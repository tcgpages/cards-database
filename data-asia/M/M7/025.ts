import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "パーモット" },
	illustrator: "Ligton",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: { ja: "ふわふわの 体毛が バッテリー。 電気自動車と 同じ 量の 電気を 蓄えることができる。" },
	stage: "Stage2",
	evolveFrom: { ja: "パモット" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "にれんげき" },
			effect: { ja: "このポケモンは、ワザを2回連続で使える。（1回目のワザで相手のバトルポケモンがきぜつしたなら、次のバトルポケモンが出たあと、2回目のワザを使う。）" },
		},
	],

	attacks: [
		{
			name: { ja: "マッハボルト" },
			damage: 100,
			cost: ["Lightning", "Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735190 },
		},
	],
	regulationMark: "J",
	rarity: "Rare",
	dexId: [923],
}

export default card
