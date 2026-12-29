import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ガラル マッギョV" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 200,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "メタルはだ" },
			effect: { ja: "このポケモンの最大HPは、このポケモンについている鋼エネルギー1個につき「20」大きくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "トラップバイト" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンがワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを12個のせる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570329 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [618],
}

export default card
