import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "アマルルガ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "マイナス１５０度の 冷気を ひし形の 結晶から 出して 敵を 包み 氷漬けにする。" },
	stage: "Stage1",
	evolveFrom: { ja: "アマルス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "アイスウォール" },
			effect: { ja: "このポケモンがいるかぎり、水エネルギーがついている自分の水ポケモン全員が、相手のポケモンから受けるワザのダメージは「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "こごえるかぜ" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564081,
				tcgplayer: 603441,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564081 },
		},
	],
	rarity: "Uncommon",
	dexId: [699],
}

export default card
