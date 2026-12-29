import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ガラル バリコオル" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "タップダンスの 達人。 氷で できた ステッキを 振り 軽やかな ステップを 披露する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガラル バリヤード" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "バリアフリー" },
			effect: { ja: "このポケモンがいるかぎり、エネルギーがついている自分のポケモン全員は、相手のポケモンが使うワザの効果を受けない。（すでに受けている効果は、なくならない。）" },
		},
	],

	attacks: [
		{
			name: { ja: "トリプルスピン" },
			damage: "50×",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570202 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [866],
}

export default card
